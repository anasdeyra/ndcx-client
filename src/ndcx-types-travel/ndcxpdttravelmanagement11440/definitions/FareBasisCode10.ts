import { Application32 } from "./Application32";

/**
 * FareBasisCode
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface FareBasisCode10 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** Application */
    Application?: Application32;
}
