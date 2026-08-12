
/**
 * Warning
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Warning2 {
    /** CodeType|xs:token */
    Code?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** CodeType|xs:token */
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
