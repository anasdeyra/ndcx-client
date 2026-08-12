import { PassengerReferences1 } from "./PassengerReferences1";

/**
 * AssociatedPassenger
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AssociatedPassenger {
    /** xs:boolean */
    AllPassengerInd?: boolean;
    /** PassengerReferences[] */
    PassengerReferences?: Array<PassengerReferences1>;
}
