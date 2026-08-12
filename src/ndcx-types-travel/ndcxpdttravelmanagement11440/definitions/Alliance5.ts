import { MarketingCarrier7 } from "./MarketingCarrier7";

/**
 * Alliance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Alliance5 {
    /** AllianceCodeContentType|xs:token|length */
    AllianceCode?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    Name?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Carrier[] */
    Carrier?: Array<MarketingCarrier7>;
}
