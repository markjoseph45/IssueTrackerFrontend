const initState = {
    monitoringData: {},
    monitoringTable: {}

}

const MonitoringReducers = (state = initState, action) => {
    switch(action.type) {
        case "MONITORING_DATA":
            return {
                ...state,
                monitoringData: action.payload
            }
        
            

        default: return state;
    }
}

export default MonitoringReducers;