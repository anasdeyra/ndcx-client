
/**
 * Corporation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Corporation4 {
    /** ID_Type|xs:token */
    CorporateID?: string;
    /** StationNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** TextType|xs:string */
    CorporateCodeText?: string;
    /** NumberType|xs:decimal */
    IATA_Number?: number;
}
