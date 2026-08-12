import { ServiceBundle2 } from "./ServiceBundle2";

/**
 * ServiceDefinitionAssociation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ServiceDefinitionAssociation2 {
    /** ID_Type|xs:token */
    BaggageAllowanceRefID?: string;
    /** ID_Type|xs:token */
    SeatProfileRefID?: string;
    /** ServiceBundle */
    ServiceBundle?: ServiceBundle2;
}
