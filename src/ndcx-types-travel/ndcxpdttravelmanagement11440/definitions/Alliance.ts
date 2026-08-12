
/**
 * Alliance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Alliance {
    /** AllianceCodeType|AllianceCodeContentType */
    AllianceCode?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
}
