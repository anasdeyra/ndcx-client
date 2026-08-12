import { TicketInfo } from "./TicketInfo";
import { CouponInfo } from "./CouponInfo";
import { PaperCouponRange } from "./PaperCouponRange";
import { BaseFareInfo } from "./BaseFareInfo";
import { FirstDpiGroup } from "./FirstDpiGroup";
import { SecondDpiGroup } from "./SecondDpiGroup";

/** automaticReissueInfo */
export interface AutomaticReissueInfo {
    /** ticketInfo */
    ticketInfo?: TicketInfo;
    /** couponInfo */
    couponInfo?: CouponInfo;
    /** paperCouponRange */
    paperCouponRange?: PaperCouponRange;
    /** baseFareInfo */
    baseFareInfo?: BaseFareInfo;
    /** firstDpiGroup */
    firstDpiGroup?: FirstDpiGroup;
    /** secondDpiGroup */
    secondDpiGroup?: SecondDpiGroup;
}
