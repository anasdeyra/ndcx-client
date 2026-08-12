import { SelectedOffer1 } from "./SelectedOffer1";

/**
 * AcceptOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface AcceptOffer {
    /** SelectedOffer[] */
    SelectedOffer?: Array<SelectedOffer1>;
    /** OrderRequestType */
    CreateOrderItem?: Array<string>;
}
