import { RepricedOfferItem } from "./RepricedOfferItem";

/**
 * RepricedOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface RepricedOffer {
    /** ID_Type|xs:token */
    OfferRefID?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** IndType|xs:boolean */
    RequestedDateInd?: boolean;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** RepricedOfferItem[] */
    RepricedOfferItem?: Array<RepricedOfferItem>;
}
