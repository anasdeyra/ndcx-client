import { MarketingCarrier6 } from "./MarketingCarrier6";

/**
 * Alliance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Alliance4 {
    /** AllianceCodeContentType|xs:token|length */
    AllianceCode?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    Name?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Carrier[] */
    Carrier?: Array<MarketingCarrier6>;
}
