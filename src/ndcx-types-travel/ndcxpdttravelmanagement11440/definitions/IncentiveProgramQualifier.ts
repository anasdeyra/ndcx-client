
/**
 * IncentiveProgramQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface IncentiveProgramQualifier {
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** xsd:string */
    AccountID?: string;
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    AirlineID?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    MemberStatus?: string;
}
