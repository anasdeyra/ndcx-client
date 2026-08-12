import { BilateralProcessTimeLimit1 } from "./BilateralProcessTimeLimit1";
import { BookingRef3 } from "./BookingRef3";
import { OrderItem1 } from "./OrderItem1";
import { OriginalOrder } from "./OriginalOrder";
import { PaxGroup2 } from "./PaxGroup2";
import { PaymentInfo2 } from "./PaymentInfo2";
import { TotalPrice1 } from "./TotalPrice1";

/**
 * Order
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Order3 {
    /** ID_Type|xs:token */
    OrderID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** UniformResourceID_Type|xs:anyURI */
    WebAddressURI?: string;
    /** OrderStatusCodeType|OrderStatusContentType */
    StatusCode?: string;
    /** xs:dateTime */
    DepositTimeLimitDateTime?: Date;
    /** xs:dateTime */
    NamingTimeLimitDateTime?: Date;
    /** xs:dateTime */
    PaymentTimeLimitDateTime?: Date;
    /** BilateralProcessTimeLimit[] */
    BilateralProcessTimeLimit?: Array<BilateralProcessTimeLimit1>;
    /** BookingRef[] */
    BookingRef?: Array<BookingRef3>;
    /** OrderItem[] */
    OrderItem?: Array<OrderItem1>;
    /** OriginalOrder */
    OriginalOrder?: OriginalOrder;
    /** PaxGroup */
    PaxGroup?: PaxGroup2;
    /** PaymentInfo[] */
    PaymentInfo?: Array<PaymentInfo2>;
    /** TotalPrice */
    TotalPrice?: TotalPrice1;
}
