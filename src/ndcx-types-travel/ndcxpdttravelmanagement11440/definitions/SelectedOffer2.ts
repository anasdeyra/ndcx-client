import { SelectedOfferItem2 } from "./SelectedOfferItem2";

/**
 * SelectedOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface SelectedOffer2 {
    /** ID_Type|xs:token */
    OfferID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** ID_Type|xs:token */
    ShoppingResponseRefID?: string;
    /** xs:decimal */
    TotalOfferPriceAmount?: number;
    /** SelectedOfferItem[] */
    SelectedOfferItem?: Array<SelectedOfferItem2>;
}
