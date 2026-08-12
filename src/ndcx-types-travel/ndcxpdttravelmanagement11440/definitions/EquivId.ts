
/**
 * EquivID
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface EquivId {
    /** xsd:token */
    EquivalentID_Key?: string;
    /** UniqueStringID_SimpleType|xsd:string|minLength */
    ID_Value?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Owner?: string;
}
