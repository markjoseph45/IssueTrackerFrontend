const initState = {
    monitoringData: {},
    monitoringTableData: {}

}

const MonitoringReducers = (state = initState, action) => {
    switch(action.type) {
        case "MONITORING_DATA":
            return {
                ...state,
                monitoringData: action.payload
            }
        case "MONITORING_TABLE_DATA":
            return {
                ...state,
                monitoringTableData: action.payload
            }
        
            

        default: return state;
    }
}

export default MonitoringReducers;