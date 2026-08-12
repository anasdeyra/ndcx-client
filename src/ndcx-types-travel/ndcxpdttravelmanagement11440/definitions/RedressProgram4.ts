
/**
 * RedressProgram
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface RedressProgram4 {
    /** RedressID_Type|xs:token|minLength,maxLength */
    RedressID?: string;
    /** NameType|xs:token */
    ProgramName?: string;
    /** CountryCodeType|CountryCodeContentType */
    CountryCode?: string;
}
