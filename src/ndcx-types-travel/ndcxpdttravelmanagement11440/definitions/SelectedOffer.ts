import { SelectedOfferItem } from "./SelectedOfferItem";

/**
 * SelectedOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface SelectedOffer {
    /** ID_Type|xsd:token */
    OfferRefID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** ID_Type|xsd:token */
    ShoppingResponseRefID?: string;
    /** xs:decimal */
    TotalOfferPriceAmount?: number;
    /** SelectedOfferItem[] */
    SelectedOfferItem?: Array<SelectedOfferItem>;
}
