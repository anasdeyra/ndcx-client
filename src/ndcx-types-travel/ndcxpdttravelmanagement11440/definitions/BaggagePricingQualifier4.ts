
/**
 * BaggagePricingQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface BaggagePricingQualifier4 {
    /** IATA_CodeType|xs:string|pattern */
    BaggageOption?: Array<string>;
    /** IATA_CodeType|xs:string|pattern */
    RequestAction?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    OptionalCharges?: string;
}
