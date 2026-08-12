import { ServiceBundle3 } from "./ServiceBundle3";

/**
 * ServiceDefinitionAssociation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ServiceDefinitionAssociation3 {
    /** ID_Type|xs:token */
    BaggageAllowanceRefID?: string;
    /** ID_Type|xs:token */
    SeatProfileRefID?: string;
    /** ServiceBundle */
    ServiceBundle?: ServiceBundle3;
}
