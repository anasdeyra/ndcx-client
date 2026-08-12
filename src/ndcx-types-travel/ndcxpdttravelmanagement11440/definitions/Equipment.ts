
/**
 * Equipment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Equipment {
    /** AircraftEquipSimpleType|xsd:string|length */
    AircraftCode?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    AirlineEquipCode?: string;
}
