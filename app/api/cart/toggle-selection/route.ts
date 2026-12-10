import connectDB from "@/lib/db/dbConnection";
import { auth, sendErrorRes, sendSuccessRes } from "@/lib/helper";
import CartItem from "@/lib/Schemas/cartSchema";
import { NextRequest } from "next/server";

export async function PATCH(req: NextRequest) {
    try {
        const { isSelected } = await req.json();

        if (typeof isSelected !== "boolean") {
            return sendErrorRes({
                status: 400,
                message: "Invalid selection value"
            });
        }

        await connectDB();
        const user = await auth();

        const result = await CartItem.updateMany(
            { user: user.id },
            { $set: { isSelected } }
        );

        if (result.matchedCount === 0) {
            return sendErrorRes({
                status: 404,
                message: "Cart is empty"
            });
        }

        return sendSuccessRes({
            status: 200,
            message: "Cart selection updated successfully",
            data: result
        });

    } catch (error) {
        console.error("Error updating cart selection:", error);

        return sendErrorRes({
            message: "Failed to update cart selection",
            error: error instanceof Error
                ? error.message
                : "Internal Server Error"
        });
    }
}
