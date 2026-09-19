import * as React from "react";

import styles from './UILoader.module.scss';

const UILoader: React.FC = () => {
    return (
        <span className={styles['loader']}/>
    );
};

export default UILoader;