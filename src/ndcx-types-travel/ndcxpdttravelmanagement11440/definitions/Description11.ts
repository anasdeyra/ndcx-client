import { Media19 } from "./Media19";

/**
 * Description
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Description11 {
    /** DescriptionSimpleType|xs:string|minLength */
    Text?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    MarkupStyle?: string;
    /** xs:string */
    Link?: string;
    /** Media[] */
    Media?: Array<Media19>;
    /** xs:token */
    OriginDestinationReference?: string;
}
