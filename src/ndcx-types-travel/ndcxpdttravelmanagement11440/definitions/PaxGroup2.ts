
/**
 * PaxGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface PaxGroup2 {
    /** ID_Type|xs:token */
    GroupID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** QtyType|xs:decimal */
    IntendedPaxQty?: number;
    /** ID_Type|xs:token */
    ContactInfoRefID?: string;
}
