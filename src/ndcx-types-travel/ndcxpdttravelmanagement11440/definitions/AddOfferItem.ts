import { FareDetail2 } from "./FareDetail2";
import { Service7 } from "./Service7";
import { TotalPrice4 } from "./TotalPrice4";
import { OriginalOrderItemDifferential } from "./OriginalOrderItemDifferential";

/**
 * AddOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AddOfferItem {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** IndType|xs:boolean */
    MandatoryInd?: boolean;
    /** IndType|xs:boolean */
    ModificationProhibitedInd?: boolean;
    /** ID_Type|xs:token */
    OrderItemRefID?: Array<string>;
    /** FareDetail[] */
    FareDetail?: Array<FareDetail2>;
    /** Service[] */
    Service?: Array<Service7>;
    /** Price */
    Price?: TotalPrice4;
    /** OriginalOrderItemDifferential */
    OriginalOrderItemDifferential?: OriginalOrderItemDifferential;
    /** NewOfferItemDifferential */
    NewOfferItemDifferential?: OriginalOrderItemDifferential;
    /** PenaltyDifferential */
    PenaltyDifferential?: OriginalOrderItemDifferential;
    /** FeesDifferential */
    FeesDifferential?: OriginalOrderItemDifferential;
    /** DifferentialAmountDue */
    DifferentialAmountDue?: OriginalOrderItemDifferential;
}
