import { Application10 } from "./Application10";

/**
 * FareBasis
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface FareBasis2 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** Application */
    Application?: Application10;
    /** InstanceClassRefSimpleType|xs:token */
    SegmentReferences?: string;
}
