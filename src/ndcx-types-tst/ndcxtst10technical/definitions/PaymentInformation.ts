import { Payment1 } from "./Payment1";
import { TourOperatorInfo } from "./TourOperatorInfo";

/** paymentInformation */
export interface PaymentInformation {
    /** payment */
    payment?: Payment1;
    /** operatorCode */
    operatorCode?: TourOperatorInfo;
}
