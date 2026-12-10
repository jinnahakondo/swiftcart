import connectDB from "@/lib/db/dbConnection";
import { auth, sendErrorRes, sendSuccessRes } from "@/lib/helper";
import CartItem from "@/lib/Schemas/cartSchema";
import { NextRequest } from "next/server";

export async function PATCH(req: NextRequest) {
    try {
        await connectDB();

        const user = await auth();
        const { product, color, size, isSelected } = await req.json();

        if (typeof isSelected !== "boolean") {
            return sendErrorRes({
                status: 400,
                message: "Invalid selection value"
            });
        }

        const updatedItem = await CartItem.findOneAndUpdate(
            { user: user.id, product, color, size },
            { $set: { isSelected } },
            { new: true },
        );

        if (!updatedItem) {
            return sendErrorRes({
                status: 404,
                message: "Cart item not found"
            });
        }

        return sendSuccessRes({
            status: 200,
            message: "Item selection toggled successfully",
            data: updatedItem
        });

    } catch (error) {
        console.error("Error updating cart item:", error);

        return sendErrorRes({
            message: "Failed to update cart item",
            error: error instanceof Error
                ? error.message
                : "Internal Server Error"
        });
    }
}