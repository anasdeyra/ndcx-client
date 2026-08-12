
/**
 * DiscountProgramQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface DiscountProgramQualifier1 {
    /** xs:string */
    Account?: string;
    /** OtherCodeSimpleType|xs:string|minLength,maxLength */
    AssocCode?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
