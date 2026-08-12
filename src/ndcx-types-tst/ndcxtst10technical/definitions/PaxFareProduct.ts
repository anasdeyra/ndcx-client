import { PaxFareDetail } from "./PaxFareDetail";
import { FeeRef } from "./FeeRef";
import { EmdPaxReference } from "./EmdPaxReference";
import { PassengerRange1 } from "./PassengerRange1";
import { PassengerTaxDetails } from "./PassengerTaxDetails";
import { TourInformation } from "./TourInformation";
import { Fare } from "./Fare";
import { FareDetails3 } from "./FareDetails3";

/** paxFareProduct */
export interface PaxFareProduct {
    /** paxFareDetail */
    paxFareDetail?: PaxFareDetail;
    /** feeRef */
    feeRef?: FeeRef;
    /** paxReference[] */
    paxReference?: Array<EmdPaxReference>;
    /** passengerRange */
    passengerRange?: PassengerRange1;
    /** passengerTaxDetails */
    passengerTaxDetails?: PassengerTaxDetails;
    /** tourInformation */
    tourInformation?: TourInformation;
    /** fare[] */
    fare?: Array<Fare>;
    /** fareDetails[] */
    fareDetails?: Array<FareDetails3>;
}
