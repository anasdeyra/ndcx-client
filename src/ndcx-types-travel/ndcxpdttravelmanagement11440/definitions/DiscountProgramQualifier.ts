
/**
 * DiscountProgramQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface DiscountProgramQualifier {
    /** xsd:string */
    Account?: string;
    /** OtherCodeSimpleType|xsd:string|minLength,maxLength */
    AssocCode?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
}
