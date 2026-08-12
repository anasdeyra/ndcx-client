
/**
 * Warning
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Warning3 {
    /** CodeType|xs:token */
    Code?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** LangCodeType|LangCodeContentType */
    LanguageCode?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    OwnerName?: string;
    /** TextType|xs:string */
    StatusText?: string;
    /** TextType|xs:string */
    TagText?: string;
    /** CodeType|xs:token */
    TypeCode?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
}
