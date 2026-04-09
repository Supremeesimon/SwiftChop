"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.onOrderStatusChange = exports.sendOrderNotification = exports.refundOrder = exports.initializePaystackPayment = exports.createPaystackSubaccount = exports.verifyBankAccount = exports.notifyShipdayReadyForPickup = exports.createShipdayOrder = void 0;
const functions = __importStar(require("firebase-functions"));
const admin = __importStar(require("firebase-admin"));
const serviceAccount = __importStar(require("../service-account-key.json"));
// Initialize Firebase Admin SDK with service account
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: "swiftchop-ae40e"
});
const db = admin.firestore();
// Shipday integration - create order
exports.createShipdayOrder = functions.https.onCall(async (data, context) => {
    // Verify user is authenticated
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }
    const { orderId } = data;
    try {
        // Get order from Firestore
        const orderDoc = await db.collection('orders').doc(orderId).get();
        if (!orderDoc.exists) {
            throw new functions.https.HttpsError('not-found', 'Order not found');
        }
        const order = orderDoc.data();
        // TODO: Implement Shipday API call
        // This is where you would make the actual Shipday API call
        console.log('Shipday order creation to be implemented for order:', orderId);
        // Mock response for now
        return {
            success: true,
            shipdayOrderId: `SHIPDAY_${Date.now()}`,
            trackingUrl: `https://track.shipday.com/${orderId}`,
        };
    }
    catch (error) {
        console.error('Shipday order creation error:', error);
        throw new functions.https.HttpsError('internal', 'Failed to create Shipday order');
    }
});
// Shipday integration - notify ready for pickup
exports.notifyShipdayReadyForPickup = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }
    const { orderId } = data;
    try {
        // TODO: Implement Shipday API call for ready pickup notification
        console.log('Shipday ready pickup notification to be implemented for order:', orderId);
        return {
            success: true,
            message: 'Shipday notified of ready pickup',
        };
    }
    catch (error) {
        console.error('Shipday ready pickup error:', error);
        throw new functions.https.HttpsError('internal', 'Failed to notify Shipday');
    }
});
// Paystack integration - verify bank account
exports.verifyBankAccount = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }
    const { account_number, bank_code } = data;
    try {
        // TODO: Implement Paystack bank verification API call
        console.log('Paystack bank verification to be implemented');
        // Mock response for now
        return {
            account_name: 'Mock Account Name',
        };
    }
    catch (error) {
        console.error('Bank verification error:', error);
        throw new functions.https.HttpsError('internal', 'Failed to verify bank account');
    }
});
// Paystack integration - create subaccount
exports.createPaystackSubaccount = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }
    const { user_id, business_name, bank_code, account_number, percentage_charge } = data;
    try {
        // TODO: Implement Paystack subaccount creation API call
        console.log('Paystack subaccount creation to be implemented');
        // Mock response for now
        return {
            subaccount_code: `SUBACC_${Date.now()}`,
        };
    }
    catch (error) {
        console.error('Subaccount creation error:', error);
        throw new functions.https.HttpsError('internal', 'Failed to create subaccount');
    }
});
// Paystack integration - initialize payment
exports.initializePaystackPayment = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }
    const { email, amount, order_id, subaccount, metadata } = data;
    try {
        // TODO: Implement Paystack payment initialization API call
        console.log('Paystack payment initialization to be implemented');
        // Mock response for now
        return {
            authorization_url: `https://checkout.paystack.com/mock_${order_id}`,
            access_code: `ACCESS_${Date.now()}`,
            reference: `REF_${order_id}_${Date.now()}`,
        };
    }
    catch (error) {
        console.error('Payment initialization error:', error);
        throw new functions.https.HttpsError('internal', 'Failed to initialize payment');
    }
});
// Order refund processing
exports.refundOrder = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }
    const { order_id } = data;
    try {
        // TODO: Implement refund processing (Paystack or other payment provider)
        console.log('Order refund processing to be implemented for order:', order_id);
        // Mock response for now
        return {
            refunded: true,
            refund_id: `REFUND_${Date.now()}`,
            message: 'Refund initiated successfully',
        };
    }
    catch (error) {
        console.error('Refund processing error:', error);
        throw new functions.https.HttpsError('internal', 'Failed to process refund');
    }
});
// Send push notification for order updates
exports.sendOrderNotification = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }
    const { user_id, title, body, order_id, status } = data;
    try {
        // Get user's push token
        const userDoc = await db.collection('user_profiles').doc(user_id).get();
        if (!userDoc.exists) {
            throw new functions.https.HttpsError('not-found', 'User not found');
        }
        const user = userDoc.data();
        const pushToken = user === null || user === void 0 ? void 0 : user.push_token;
        if (!pushToken) {
            return { success: false, message: 'No push token found for user' };
        }
        // TODO: Implement actual push notification sending
        console.log('Push notification to be implemented:', { title, body, order_id, status });
        return {
            success: true,
            message: 'Notification sent successfully',
        };
    }
    catch (error) {
        console.error('Push notification error:', error);
        throw new functions.https.HttpsError('internal', 'Failed to send notification');
    }
});
// Order status change trigger
exports.onOrderStatusChange = functions.firestore
    .document('orders/{orderId}')
    .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();
    // Check if status changed
    if (before.status === after.status) {
        return null;
    }
    const orderId = context.params.orderId;
    console.log(`Order ${orderId} status changed from ${before.status} to ${after.status}`);
    // Send notification to customer if status changed
    if (after.customer_id) {
        try {
            const messages = {
                confirmed: {
                    title: 'Order Accepted',
                    body: `${after.restaurant_name} has accepted your order. A rider will be assigned shortly.`
                },
                preparing: {
                    title: 'Being Prepared',
                    body: `Your order from ${after.restaurant_name} is now being prepared.`
                },
                on_the_way: {
                    title: 'Ready for Pickup',
                    body: `Your food from ${after.restaurant_name} is ready. A rider is on the way!`
                },
                cancelled: {
                    title: 'Order Cancelled',
                    body: `Your order from ${after.restaurant_name} has been cancelled.`
                },
            };
            const message = messages[after.status];
            if (message) {
                // Call notification function
                await (0, exports.sendOrderNotification)({
                    user_id: after.customer_id,
                    title: message.title,
                    body: message.body,
                    order_id: orderId,
                    status: after.status,
                }, { auth: { uid: 'system' } });
            }
        }
        catch (error) {
            console.error('Failed to send order status notification:', error);
        }
    }
    return null;
});
//# sourceMappingURL=index.js.map