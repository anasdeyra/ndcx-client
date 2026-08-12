
/**
 * RedressProgram
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface RedressProgram2 {
    /** RedressID_Type|xs:token|minLength,maxLength */
    RedressID?: string;
    /** NameType|xs:token */
    ProgramName?: string;
    /** CountryCodeType|CountryCodeContentType */
    CountryCode?: string;
}
