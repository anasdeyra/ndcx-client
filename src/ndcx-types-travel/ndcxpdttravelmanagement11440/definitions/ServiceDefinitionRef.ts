
/**
 * ServiceDefinitionRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface ServiceDefinitionRef {
    /** ID_Type|xs:token */
    ServiceDefinitionRefID?: string;
    /** ID_Type|xs:token */
    PaxSegmentRefID?: Array<string>;
}
