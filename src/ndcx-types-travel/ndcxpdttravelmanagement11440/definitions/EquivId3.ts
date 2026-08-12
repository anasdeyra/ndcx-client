
/**
 * EquivID
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface EquivId3 {
    /** xs:token */
    EquivalentID_Key?: string;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    ID_Value?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Owner?: string;
}
