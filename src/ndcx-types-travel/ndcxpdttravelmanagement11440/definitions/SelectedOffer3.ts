import { SelectedOfferItem3 } from "./SelectedOfferItem3";

/**
 * SelectedOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface SelectedOffer3 {
    /** ID_Type|xs:token */
    OfferRefID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** ID_Type|xs:token */
    ShoppingResponseRefID?: string;
    /** xs:decimal */
    TotalOfferPriceAmount?: number;
    /** SelectedOfferItem[] */
    SelectedOfferItem?: Array<SelectedOfferItem3>;
}
