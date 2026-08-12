import { ClientType } from "./ClientType";
import { CustomerDevice } from "./CustomerDevice";
import { Currency3 } from "./Currency3";
import { ReservationInfo } from "./ReservationInfo";
import { TxnDatas1 } from "./TxnDatas1";

/**
 * Details
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Details7 {
    /** xs:dateTime */
    TrxTimestamp?: Date;
    /** ClientType */
    ClientType?: ClientType;
    /** CustomerDevice */
    CustomerDevice?: CustomerDevice;
    /** Currency */
    Currency?: Currency3;
    /** ReservationInfo */
    ReservationInfo?: ReservationInfo;
    /** TxnDatas */
    TxnDatas?: TxnDatas1;
}
