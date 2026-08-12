import { MarketingCarrier4 } from "./MarketingCarrier4";

/**
 * Alliance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Alliance2 {
    /** AllianceCodeType|AllianceCodeContentType */
    AllianceCode?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Carrier[] */
    Carrier?: Array<MarketingCarrier4>;
}
