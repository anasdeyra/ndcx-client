import { Certificate4 } from "./Certificate4";
import { Holder4 } from "./Holder4";

/**
 * PrepaidProgramDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PrepaidProgramDetail4 {
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** Certificate[] */
    Certificate?: Array<Certificate4>;
    /** ProperNameSimpleType|xs:string|maxLength */
    ProgramName?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ProgramCode?: string;
    /** Holder */
    Holder?: Holder4;
}
