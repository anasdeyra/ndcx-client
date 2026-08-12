
/**
 * Equipment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Equipment1 {
    /** AircraftEquipSimpleType|xs:string|length */
    AircraftCode?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    AirlineEquipCode?: string;
}
