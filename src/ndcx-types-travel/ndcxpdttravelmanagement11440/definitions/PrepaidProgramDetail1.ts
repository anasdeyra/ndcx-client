import { Certificate1 } from "./Certificate1";
import { Holder1 } from "./Holder1";

/**
 * PrepaidProgramDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PrepaidProgramDetail1 {
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** Certificate[] */
    Certificate?: Array<Certificate1>;
    /** ProperNameSimpleType|xs:string|maxLength */
    ProgramName?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ProgramCode?: string;
    /** Holder */
    Holder?: Holder1;
}
