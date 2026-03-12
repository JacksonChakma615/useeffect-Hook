import React from 'react';

const Singgeluserdata = ({singledata}) => {
    const {name , phone ,website , email} =singledata
    return (
        <div>
           <p>{name}</p>
           <p>{phone}</p>
           <h4>{website}</h4>
           <h4>{email}</h4>
        </div>
    );
};

export default Singgeluserdata;