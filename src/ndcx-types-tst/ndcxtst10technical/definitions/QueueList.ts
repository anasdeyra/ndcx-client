import { Scroll } from "./Scroll";
import { TargetOffice } from "./TargetOffice";
import { QueueNumber } from "./QueueNumber";
import { CategoryDetails } from "./CategoryDetails";
import { Date } from "./Date";
import { ScanRange } from "./ScanRange";
import { SearchCriteria } from "./SearchCriteria";
import { PassengerName } from "./PassengerName";
import { AgentSine } from "./AgentSine";
import { AccountNumber } from "./AccountNumber";
import { FlightInformation2 } from "./FlightInformation2";
import { Pos1 } from "./Pos1";
import { TierLevelAndCustomerValue } from "./TierLevelAndCustomerValue";
import { SortCriteria } from "./SortCriteria";

/** Queue_List */
export interface QueueList {
    /** scroll */
    scroll?: Scroll;
    /** targetOffice */
    targetOffice?: TargetOffice;
    /** queueNumber */
    queueNumber?: QueueNumber;
    /** categoryDetails */
    categoryDetails?: CategoryDetails;
    /** date */
    date?: Date;
    /** scanRange */
    scanRange?: ScanRange;
    /** searchCriteria[] */
    searchCriteria?: Array<SearchCriteria>;
    /** passengerName[] */
    passengerName?: Array<PassengerName>;
    /** agentSine */
    agentSine?: AgentSine;
    /** accountNumber */
    accountNumber?: AccountNumber;
    /** flightInformation[] */
    flightInformation?: Array<FlightInformation2>;
    /** pos[] */
    pos?: Array<Pos1>;
    /** tierLevelAndCustomerValue[] */
    tierLevelAndCustomerValue?: Array<TierLevelAndCustomerValue>;
    /** sortCriteria */
    sortCriteria?: SortCriteria;
}
