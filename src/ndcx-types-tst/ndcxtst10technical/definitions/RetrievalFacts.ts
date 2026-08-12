import { Retrieve } from "./Retrieve";
import { ReservationOrProfileIdentifier } from "./ReservationOrProfileIdentifier";
import { PersonalFacts } from "./PersonalFacts";
import { FrequentFlyer } from "./FrequentFlyer";
import { Accounting2 } from "./Accounting2";

/** retrievalFacts */
export interface RetrievalFacts {
    /** retrieve */
    retrieve?: Retrieve;
    /** reservationOrProfileIdentifier */
    reservationOrProfileIdentifier?: ReservationOrProfileIdentifier;
    /** personalFacts */
    personalFacts?: PersonalFacts;
    /** frequentFlyer */
    frequentFlyer?: FrequentFlyer;
    /** accounting */
    accounting?: Accounting2;
}
