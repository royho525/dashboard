import { NextRequest, NextResponse } from "next/server";
import moment from "moment";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  const { amount, orderId } = await req.json();

  const tmnCode = process.env.TMN_CODE;
  const secretKey = process.env.SECRET_KEY;
  const vnpURL = process.env.VNPAY_URL;
  const returnURL = process.env.RETURN_URL;

  const date = new Date();
  const createDate = moment(date).format("YYYYMMDDHHmmss");

  let vnp_Params: any = {
    vnp_Version: "2.1.0",
    vnp_Command: "pay",
    vnp_TmnCode: tmnCode,
    vnp_Locale: "vn",
    vnp_CurrCode: "VND",
    vnp_TxnRef: orderId, // Mã đơn hàng của bạn
    vnp_OrderInfo: `Thanh toan don hang ${orderId}`,
    vnp_OrderType: "other",
    vnp_Amount: amount * 100, // VNPAY nhân 100
    vnp_ReturnUrl: returnURL,
    vnp_IpAddr: "127.0.0.1",
    vnp_CreateDate: createDate,
  };

  // 1. Sắp xếp các tham số theo thứ tự bảng chữ cái (Bắt buộc)
  vnp_Params = Object.keys(vnp_Params)
    .sort()
    .reduce((obj: any, key) => {
      obj[key] = vnp_Params[key];
      return obj;
    }, {});

  // 2. Tạo chuỗi query string
  const querystring = new URLSearchParams(vnp_Params).toString();

  if (!tmnCode || !secretKey || !vnpURL || !returnURL) {
    return NextResponse.json(
      { error: "Missing VNPay configuration" },
      { status: 500 },
    );
  }

  // 3. Tạo mã băm Secure Hash
  const hmac = crypto.createHmac("sha512", secretKey);
  const signed = hmac.update(Buffer.from(querystring, "utf-8")).digest("hex");

  // 4. Trả về URL hoàn chỉnh
  const finalUrl = `${vnpURL}?${querystring}&vnp_SecureHash=${signed}`;

  return NextResponse.json({ url: finalUrl });
}
