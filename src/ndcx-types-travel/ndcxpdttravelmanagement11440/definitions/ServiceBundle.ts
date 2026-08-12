
/**
 * ServiceBundle
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ServiceBundle {
    /** QtyType|xs:decimal */
    MaximumServiceQty?: number;
    /** ID_Type|xsd:token */
    ServiceDefinitionRefID?: Array<string>;
}
