import { TicketInfo } from "./TicketInfo";
import { CouponInfo } from "./CouponInfo";

/** paperCouponRange */
export interface PaperCouponRange {
    /** ticketInfo */
    ticketInfo?: TicketInfo;
    /** couponInfo */
    couponInfo?: CouponInfo;
}
