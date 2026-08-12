import { MarketingCarrier5 } from "./MarketingCarrier5";

/**
 * Alliance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Alliance3 {
    /** AllianceCodeType|AllianceCodeContentType */
    AllianceCode?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** Carrier[] */
    Carrier?: Array<MarketingCarrier5>;
}
