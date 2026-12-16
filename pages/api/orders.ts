
import type { NextApiRequest, NextApiResponse } from "next";
import { google } from "googleapis";
import { Resend } from "resend";
import { gadgets } from "../../data/gadgets";
import { powerStationModels } from "../../components/gadgets/power-stations/data";

import {
  colar1000Packages,
  type Colar1000PackageId,
} from "../../data/colar1000";


type ResponseData = {
  success: boolean;
  message: string;
  orderTotal?: number;
};

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed",
    });
  }

  try {


    // PERMANENT POWER STATION ORDERS
    if (req.body?.orderType === "powerStation") {
      const {
        modelId,
        customerName,
        customerPhone,
        deliveryState,
        deliveryCity,
        deliveryAddress,
        additionalNotes,
        confirmedFullPayment,
      } = req.body;

      // Validate the selected model
      if (
        typeof modelId !== "string" ||
        !Object.prototype.hasOwnProperty.call(powerStationModels, modelId)
      ) {
        return res.status(400).json({
          success: false,
          message: "The selected power station is unavailable.",
        });
      }

      const selectedModel = powerStationModels[modelId];

      // Validate product price
      if (
        typeof selectedModel.price !== "number" ||
        !Number.isFinite(selectedModel.price) ||
        selectedModel.price <= 0
      ) {
        return res.status(400).json({
          success: false,
          message: "The product price is currently unavailable.",
        });
      }

      // Validate customer and delivery information
      if (
        typeof customerName !== "string" ||
        !customerName.trim() ||
        typeof customerPhone !== "string" ||
        !customerPhone.trim() ||
        typeof deliveryState !== "string" ||
        !deliveryState.trim() ||
        typeof deliveryCity !== "string" ||
        !deliveryCity.trim() ||
        typeof deliveryAddress !== "string" ||
        !deliveryAddress.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Please fill in all required order details.",
        });
      }

      // Determine payment arrangement
      const isPayOnDeliveryAvailable =
        deliveryState === "FCT" || deliveryState === "Lagos";

      if (!isPayOnDeliveryAvailable && confirmedFullPayment !== true) {
        return res.status(400).json({
          success: false,
          message:
            "Please confirm that you agree to the full-payment requirement before submitting your order.",
        });
      }

      const paymentArrangement = isPayOnDeliveryAvailable
        ? "Pay on Delivery (subject to delivery-area and address confirmation)"
        : "Full payment by bank transfer required before dispatch. OPay Shield Pay is currently unavailable.";

     // Validate order quantity (only 1 or 2 units allowed)
      const orderQuantity = Number(req.body.quantity);

      if (
        !Number.isSafeInteger(orderQuantity) ||
        orderQuantity < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Please enter a valid order quantity.",
        });
      }

      // Calculate total using the trusted server-side product price
      const unitPrice = selectedModel.price;
      const orderTotal = unitPrice * orderQuantity;

      // Clean customer information for email display
      const safeProduct = escapeHtml(selectedModel.name);
      const safeName = escapeHtml(customerName);
      const safePhone = escapeHtml(customerPhone);
      const safeState = escapeHtml(deliveryState);
      const safeCity = escapeHtml(deliveryCity);
      const safeAddress = escapeHtml(deliveryAddress);
      const safeNotes = escapeHtml(additionalNotes || "");
      const safePayment = escapeHtml(paymentArrangement);

      // Save permanent power station order to Google Sheets
      const auth = new google.auth.GoogleAuth({
        credentials: {
          client_email: process.env.GOOGLE_CLIENT_EMAIL,
          private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(
            /\\n/g,
            "\n"
          ),
        },
        scopes: [
          "https://www.googleapis.com/auth/spreadsheets",
        ],
      });

      const sheets = google.sheets({
        version: "v4",
        auth,
      });

      await sheets.spreadsheets.values.append({
        spreadsheetId: process.env.GOOGLE_SHEET_ID,
        range: "Sheet1!A:Q",
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [
            [
              new Date().toLocaleString("en-NG", {
                timeZone: "Africa/Lagos",
              }),
              selectedModel.name,
              customerName.trim(),
              customerPhone.trim(),
              "",
              deliveryState,
              deliveryCity.trim(),
              deliveryAddress.trim(),
              orderQuantity,
              additionalNotes || "",
              "Pending",
              "",
              unitPrice,
              orderTotal,
              "",
              `${selectedModel.outputWatts}W`,
              paymentArrangement,
            ],
          ],
        },
      });

        // Email notification
        // Email failure should not make a saved order appear unsuccessful.
        try {
          const emailResult = await resend.emails.send({
            from: "StarnTech Orders <onboarding@resend.dev>",
            to: process.env.ORDER_NOTIFICATION_EMAIL!,
            subject: `New Power Station Order - ${selectedModel.name}`,
            html: `
              <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
                <h2 style="color: #15803d;">New Permanent Power Station Order</h2>
                <hr />

                <h3>Product Details</h3>
                <p>
                  <strong>Product:</strong> ${safeProduct}<br />
                  <strong>Inverter Output:</strong> ${selectedModel.outputWatts}W<br />
                  <strong>Battery Capacity:</strong> ${selectedModel.batteryCapacityWh}Wh<br />
                  <strong>Quantity:</strong> ${orderQuantity}<br />
                  <strong>Unit Price:</strong> ${formatNaira(unitPrice)}<br />
                  <strong>Order Total:</strong> ${formatNaira(orderTotal)}
                </p>

                <h3>Customer Details</h3>
                <p>
                  <strong>Name:</strong> ${safeName}<br />
                  <strong>Phone:</strong> ${safePhone}
                </p>

                <h3>Delivery Details</h3>
                <p>
                  <strong>State:</strong> ${safeState}<br />
                  <strong>City:</strong> ${safeCity}<br />
                  <strong>Address:</strong> ${safeAddress}
                </p>

                <h3>Payment Arrangement</h3>
                <p>${safePayment}</p>

                ${
                  additionalNotes
                    ? `<h3>Customer Note</h3><p>${safeNotes}</p>`
                    : ""
                }

                <hr />
                <p><strong>Order Status:</strong> Pending</p>
                <p style="color: #666; font-size: 13px;">
                  Automatically generated by StarnTech Engineering.
                </p>
              </div>
            `,
          });

          if (emailResult.error) {
            console.error(
              "Power station order email error:",
              emailResult.error
            );
          }
        } catch (emailError) {
          console.error(
            "Power station order email error:",
            emailError
          );
        }

        return res.status(200).json({
          success: true,
          message: "Order submitted successfully.",
          orderTotal,
        });
      }

        // COLAR1000 ORDERS
    if (req.body?.orderType === "colar1000") {
      const {
        packageId,
        customerName,
        customerPhone,
        deliveryState,
        deliveryCity,
        deliveryAddress,
        additionalNotes,
      } = req.body;

      if (
        typeof packageId !== "string" ||
        !Object.prototype.hasOwnProperty.call(colar1000Packages, packageId) ||
        !customerName?.trim() ||
        !customerPhone?.trim() ||
        !deliveryState?.trim() ||
        !deliveryCity?.trim() ||
        !deliveryAddress?.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Please fill in all required order details.",
        });
      }

      const selectedPackage =
        colar1000Packages[packageId as Colar1000PackageId];

      const orderTotal = selectedPackage.price;
      const unitPrice = selectedPackage.unitPrice;
      const orderQuantity = selectedPackage.quantity;

      const paymentArrangement =
        deliveryState === "FCT"
          ? "Pay on Delivery (subject to address confirmation)"
          : "Advance bank transfer required before dispatch";

      // Clean customer information for email display
      const safeProduct = escapeHtml(selectedPackage.name);
      const safeName = escapeHtml(customerName);
      const safePhone = escapeHtml(customerPhone);
      const safeState = escapeHtml(deliveryState);
      const safeCity = escapeHtml(deliveryCity);
      const safeAddress = escapeHtml(deliveryAddress);
      const safeGift = escapeHtml(selectedPackage.freeGift);
      const safeNotes = escapeHtml(additionalNotes || "");
      const safePayment = escapeHtml(paymentArrangement);

      // Save Colar1000 order to the existing Google Sheet
      const auth = new google.auth.GoogleAuth({
        credentials: {
          client_email: process.env.GOOGLE_CLIENT_EMAIL,
          private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(
            /\\n/g,
            "\n"
          ),
        },
        scopes: [
          "https://www.googleapis.com/auth/spreadsheets",
        ],
      });

      const sheets = google.sheets({
        version: "v4",
        auth,
      });

      await sheets.spreadsheets.values.append({
        spreadsheetId: process.env.GOOGLE_SHEET_ID,
        range: "Sheet1!A:P",
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values: [
            [
              new Date().toLocaleString("en-NG", {
                timeZone: "Africa/Lagos",
              }),
              selectedPackage.name,
              customerName,
              customerPhone,
              "",
              deliveryState,
              deliveryCity,
              deliveryAddress,
              orderQuantity,
              additionalNotes || "",
              "Pending",
              "",
              unitPrice,
              orderTotal,
              "",
              selectedPackage.output,
            ],
          ],
        },
      });

      // Email notification
      try {
        console.log("Received order type:", req.body?.orderType);
        const emailResult = await resend.emails.send({
          from: "StarnTech Orders <onboarding@resend.dev>",
          to: process.env.ORDER_NOTIFICATION_EMAIL!,
          subject: `New Order - ${selectedPackage.name}`,
          html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
              <h2 style="color: #15803d;">New Colar1000 Order</h2>
              <hr />

              <h3>Product Details</h3>
              <p>
                <strong>Product:</strong> ${safeProduct}<br />
                <strong>Output:</strong> ${escapeHtml(selectedPackage.output)}<br />
                <strong>Quantity:</strong> ${orderQuantity}<br />
                <strong>Unit Price:</strong> ${formatNaira(unitPrice)}<br />
                <strong>Order Total:</strong> ${formatNaira(orderTotal)}<br />
                <strong>Free Gift:</strong> ${safeGift}
              </p>

              <h3>Customer Details</h3>
              <p>
                <strong>Name:</strong> ${safeName}<br />
                <strong>Phone:</strong> ${safePhone}
              </p>

              <h3>Delivery Details</h3>
              <p>
                <strong>State:</strong> ${safeState}<br />
                <strong>City:</strong> ${safeCity}<br />
                <strong>Address:</strong> ${safeAddress}
              </p>

              <h3>Payment Arrangement</h3>
              <p>${safePayment}</p>

              ${
                additionalNotes
                  ? `<h3>Customer Note</h3><p>${safeNotes}</p>`
                  : ""
              }

              <hr />
              <p><strong>Status:</strong> Pending</p>
              <p style="color: #666; font-size: 13px;">
                Automatically generated by the StarnTech Gadget Store.
              </p>
            </div>
          `,
        });

        if (emailResult.error) {
          console.error("Colar1000 order email error:", emailResult.error);
        }
      } catch (emailError) {
        console.error("Colar1000 order email error:", emailError);
      }

      return res.status(200).json({
        success: true,
        message: "Order submitted successfully.",
        orderTotal,
      });
    }

    const {
      product,
      colour,
      variant,
      name,
      phone,
      whatsapp,
      state,
      city,
      address,
      quantity,
      note,
    } = req.body;

    // Validate required customer details
    if (
      !product ||
      !name ||
      !phone ||
      !state ||
      !city ||
      !address ||
      quantity === undefined ||
      quantity === null ||
      quantity === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    // Validate quantity
    const orderQuantity = Number(quantity);

    if (
      !Number.isInteger(orderQuantity) ||
      orderQuantity < 1 ||
      orderQuantity > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be between 1 and 5.",
      });
    }

    // Find the product using the trusted product catalogue
    const gadget = gadgets.find((item) => item.name === product);

    if (!gadget || !gadget.available) {
      return res.status(400).json({
        success: false,
        message: "This product is unavailable.",
      });
    }

    // Calculate the correct price on the server
    let unitPrice = gadget.price;
    let orderColour = "";
    let orderVariant = "";
    let orderModel = "";

    // Apply size/variant pricing to products that support variants
      if ("variants" in gadget) {
        if (typeof variant !== "string" || !variant.trim()) {
          return res.status(400).json({
            success: false,
            message: "Please select a product size.",
          });
        }

        const selectedVariant = gadget.variants?.find(
          (item) => item.name === variant
        );

        if (!selectedVariant) {
          return res.status(400).json({
            success: false,
            message: "The selected product size is unavailable.",
          });
        }

        if (orderQuantity > selectedVariant.stock) {
          return res.status(400).json({
            success: false,
            message: "The requested quantity exceeds available stock.",
          });
        }

        unitPrice = selectedVariant.price;
        orderVariant = selectedVariant.name;
        orderModel = selectedVariant.model;
      }

    // Apply colour-specific pricing only to products that support it
    if ("colourPrices" in gadget) {
      if (typeof colour !== "string" || !colour.trim()) {
        return res.status(400).json({
          success: false,
          message: "Please select a camera colour.",
        });
      }

      if (
        !gadget.colourAvailability ||
        !gadget.colourAvailability.available.includes(colour)
      ) {
        return res.status(400).json({
          success: false,
          message: "The selected colour is unavailable.",
        });
      }

      const selectedPrice =
        gadget.colourPrices[
          colour as keyof typeof gadget.colourPrices
        ];

      if (typeof selectedPrice !== "number") {
        return res.status(400).json({
          success: false,
          message: "Invalid product colour selection.",
        });
      }

      unitPrice = selectedPrice;
      orderColour = colour;
    }

   // Calculate total using trusted server-side pricing
const isV380 =
  product === "V380 Max 4G Solar Security Camera";

const orderTotal = isV380
  ? 75000 + (orderQuantity - 1) * 70000
  : unitPrice * orderQuantity;

    // Clean customer information for email display
    const safeProduct = escapeHtml(product);
    const safeColour = escapeHtml(orderColour);
    const safeVariant = escapeHtml(orderVariant);
    const safeModel = escapeHtml(orderModel);
    const safeName = escapeHtml(name);
    const safePhone = escapeHtml(phone);
    const safeWhatsapp = escapeHtml(whatsapp || "Not provided");
    const safeState = escapeHtml(state);
    const safeCity = escapeHtml(city);
    const safeAddress = escapeHtml(address);
    const safeNote = escapeHtml(note || "");

    // GOOGLE SHEETS
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(
          /\\n/g,
          "\n"
        ),
      },
      scopes: [
        "https://www.googleapis.com/auth/spreadsheets",
      ],
    });

    const sheets = google.sheets({
      version: "v4",
      auth,
    });

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "Sheet1!A:P",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            new Date().toLocaleString("en-NG", {
              timeZone: "Africa/Lagos",
            }),
            product,
            name,
            phone,
            whatsapp || "",
            state,
            city,
            address,
            orderQuantity,
            note || "",
            "Pending",
            orderColour,
            unitPrice,
            orderTotal,
            orderVariant,
            orderModel,
          ],
        ],
      },
    });

    // EMAIL NOTIFICATION
    // Email failure should not make a saved order appear unsuccessful.
    try {
      const emailResult = await resend.emails.send({
        from: "StarnTech Orders <onboarding@resend.dev>",
        to: process.env.ORDER_NOTIFICATION_EMAIL!,
        subject: `New Order - ${product}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">
            <h2 style="color: #15803d;">New StarnTech Order</h2>
            <p>A new order has been submitted from your website.</p>
            <hr />

            <h3>Product Details</h3>
            <p>
              <strong>Product:</strong> ${safeProduct}<br />
              ${
                orderColour
                  ? `<strong>Colour:</strong> ${safeColour}<br />`
                  : ""
              }
              <strong>Quantity:</strong> ${orderQuantity}<br />
              <strong>Unit Price:</strong> ${formatNaira(unitPrice)}<br />
              <strong>Order Total:</strong> ${formatNaira(orderTotal)}
            </p>

            <h3>Customer Details</h3>
            <p>
              <strong>Name:</strong> ${safeName}<br />
              <strong>Phone:</strong> ${safePhone}<br />
              <strong>WhatsApp:</strong> ${safeWhatsapp}
            </p>

            <h3>Delivery Details</h3>
            <p>
              <strong>State:</strong> ${safeState}<br />
              <strong>City:</strong> ${safeCity}<br />
              <strong>Address:</strong> ${safeAddress}
            </p>

            ${
              note
                ? `<h3>Customer Note</h3><p>${safeNote}</p>`
                : ""
            }

            <hr />
            <p><strong>Status:</strong> Pending</p>
            <p style="color: #666; font-size: 13px;">
             Automatically generated by Starntech Engineering.
            </p>
          </div>
        `,
      });

      if (emailResult.error) {
        console.error("Order email error:", emailResult.error);
      }
    } catch (emailError) {
      console.error("Order email error:", emailError);
    }

    return res.status(200).json({
  success: true,
  message: "Order submitted successfully.",
  orderTotal,
});
  } catch (error) {
    console.error("Order submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your order. Please try again.",
    });
  }
}
