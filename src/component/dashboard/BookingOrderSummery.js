import React from 'react'
import { useSelector, useDispatch } from 'react-redux'

const BookingOrderSummery = () => {

    const fetchproductReducer = useSelector((state) => state.Productdatareducer)
   




  return (
    <div className="rvew-right p-0">
    <div className="table-responsive">
        <h4>Your Order Summary</h4>
        <table className="table">
            <thead>
                <tr>
                    <th scope="col">Item</th>
                    <th scope="col">Qty</th>
                    <th scope="col">Last</th>

                </tr>
            </thead>
            
            <tbody>
                
                <tr>
                    <td><i className="fa-solid fa-check"></i> {fetchproductReducer?.ChooseproductList&&fetchproductReducer?.ChooseproductList[0]?.service_list[0]
?.service_name} </td>
                    <td>{fetchproductReducer?.BookingserviceDry?.qty}</td>
                    <td>AED {fetchproductReducer?.BookingserviceDry?.subtotal}</td>
                </tr>

                <tr>
                    <td><i className="fa-solid fa-check"></i> {fetchproductReducer?.ChooseproductList&&fetchproductReducer?.ChooseproductList[0]?.service_list[1]
?.service_name}  </td>
                     <td>{fetchproductReducer?.BookingserviceWash?.qty}</td>
                    <td>AED {fetchproductReducer?.BookingserviceWash?.subtotal}</td>
                </tr>

                <tr>
                    <td><i className="fa-solid fa-check"></i> {fetchproductReducer?.ChooseproductList&&fetchproductReducer?.ChooseproductList[0]?.service_list[2]
?.service_name}</td>
                      <td>{fetchproductReducer?.BookingserviceIron?.qty}</td>
                    <td>AED {fetchproductReducer?.BookingserviceIron?.subtotal}</td>
                </tr>
                <tr className="grand-totl">
                    <td colspan="3">
                        Grand Total : <span> AED {fetchproductReducer?.BookingserviceDry?.subtotal + fetchproductReducer?.BookingserviceWash?.subtotal + fetchproductReducer?.BookingserviceIron?.subtotal}</span>
                    </td>

                </tr>
            </tbody>

        </table>

     
    </div>
</div>
  )
}

export default BookingOrderSummery