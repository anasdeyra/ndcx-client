
/**
 * Corporation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Corporation6 {
    /** ID_Type|xs:token */
    CorporateID?: string;
    /** StationNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** TextType|xs:string */
    CorporateCodeText?: string;
    /** NumberType|xs:decimal */
    IATA_Number?: number;
}
