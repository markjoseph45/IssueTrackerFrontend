import React, { useState, useEffect } from 'react'
import Select, { StylesConfig } from 'react-select';
import Colors from "./../../Utilities/Styles/Colors";
import Styled from 'styled-components';

const minuteOptions = [
    { value: '00', label: '00' },
    { value: '30', label: '30' }
];

const meridianOptions = [
    { value: 'AM', label: 'AM' },
    { value: 'PM', label: 'PM' }
];

const Time = (props) => {

    const { time, options, isDisabled, timeStyles } = props;

    const [timeOptions, setTimeOptions] = useState([]);

    
    // Start react-select styles
    const globalTimeStyles = {
        background: Colors.white,
        // background: 'blue',
        // background: 'transparent',
        
        borderColor: Colors.cottonSeed,
        minHeight: '45px',
        height: '45px',
        boxShadow: 'none',
        
        '&:hover': {
            borderColor: Colors.cottonSeed
        }
    }

    const hourTimeStyles = {
        control: (provided, state) => ({
            ...provided,
            ...globalTimeStyles,
            borderRight: 'none',
            borderTopRightRadius: '0',
            borderBottomRightRadius: '0',
            
        }),
        indicatorSeparator: state => ({
            display: 'none',
            
        }),
        dropdownIndicator: state => ({
            ...state,
            padding: '5px',
            
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? Colors.grenadier : Colors.white,
            padding: '5px',
            
            // textAlign: 'center'
        }),
    };


    const minuteTimeStyles = {
        control: (provided, state) => ({
            ...provided,
            ...globalTimeStyles,
            borderRight: 'none',
            borderLeft: 'none',
            borderTopRightRadius: '0',
            borderBottomRightRadius: '0',
            borderTopLeftRadius: '0',
            borderBottomLeftRadius: '0',
            
        }),
        indicatorSeparator: state => ({
            display: 'none',
        }),
        dropdownIndicator: state => ({
            ...state,
            padding: '5px',
            
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? Colors.grenadier : Colors.white,
            padding: '5px',
            
        }),
    };


    const meredianTimeStyles = {
        control: (provided, state) => ({
            ...provided,
            ...globalTimeStyles,
            borderLeft: 'none',
            borderTopLeftRadius: '0',
            borderBottomLeftRadius: '0',
            
        }),
        indicatorSeparator: state => ({
            display: 'none',
        }),
        dropdownIndicator: state => ({
            ...state,
            padding: '5px',
            
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? Colors.grenadier : Colors.white,
            padding: '5px',
            
        }),
    };
    <div className="dropdown-menu dropdownMenuWrapper" style="z-index: 100;"></div>
    const changeHandler = (e) => {
        props.changeTime(e)
    }

    const styleHandler = () => {
        switch (timeStyles) {
            case 'hour':
                return hourTimeStyles;
            case 'minute':
                return minuteTimeStyles;
            default:
                return meredianTimeStyles;
        }
    }

    const optionsHandler = () => {
        if(options === 'hour'){
            return timeOptions;
        } else if (options === 'minute'){
            return minuteOptions;
        }else{
            return meridianOptions;
        }
    }


    useEffect(() => {
        let hourArray = [];
        for (let i = 1; i < 13; i++) {
            let hh = (i < 10) ? `0${i}` : `${i}`;
            hourArray.push({ value: hh, label: hh })
        }
        setTimeOptions(hourArray)
    }, [])

return (
    <MainWrapper>
        <Select options={optionsHandler()}
            placeholder={options === "meridian" ? 'AM' : '00'}
            styles={styleHandler()}
            isSearchable={false}
            onChange={changeHandler}
            
            defaultValue={options !== "meridian" ? time.hh : ""}
            isDisabled={isDisabled} />        
    </MainWrapper>

)
}

export default Time

const MainWrapper = Styled.div`
    .react-select-container {
        zIndex: 100;
    }
    
    .react-select__menu {
        zIndex: 100;
    }
`