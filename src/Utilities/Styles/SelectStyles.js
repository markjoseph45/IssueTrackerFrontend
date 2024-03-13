import Colors from "./../../Utilities/Styles/Colors";

const globalTimeStyles = {
    background: Colors.white,
    borderColor: Colors.cottonSeed,
    minHeight: '45px',
    height: '45px',
    boxShadow: 'none',
    '&:hover': {
        borderColor: Colors.cottonSeed
    }
}

const SelectStyles = {
    control: (provided, state) => ({
        ...provided,
        ...globalTimeStyles,
        background: state.isDisabled ? Colors.porcelain : Colors.white,
    }),
    indicatorSeparator: state => ({
        display: 'none',
    }),
    option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isSelected ? Colors.grenadier : Colors.white,
        padding: '5px',
    }),
};

export default SelectStyles;