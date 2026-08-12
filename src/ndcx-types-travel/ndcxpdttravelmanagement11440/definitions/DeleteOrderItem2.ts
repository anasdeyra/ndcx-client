import { OriginalOrderItemDifferential } from "./OriginalOrderItemDifferential";

/**
 * DeleteOrderItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface DeleteOrderItem2 {
    /** ID_Type|xs:token */
    OrderItemRefID?: string;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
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
