import {App, Button, Tooltip, ConfigProvider, Flex, Layout, theme} from 'antd'
import DataTable from './DataTable.tsx'
import {useEffect, useState} from 'react'
import {DownloadOutlined, MoonOutlined, SunOutlined} from '@ant-design/icons'
import {green, blue, orange} from '@ant-design/colors'

const Main = () => {

    const [darkMode, setDarkMode] = useState(typeof window !== 'undefined' && (window.localStorage.theme === 'dark' || (!('theme' in window.localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)))

    useEffect(() => {
        window.localStorage.setItem('theme', darkMode ? 'dark' : 'light')
    }, [darkMode]);

    return (
        <ConfigProvider theme={{algorithm: darkMode ? theme.darkAlgorithm : undefined}}>
            <App>
                <Layout style={{minHeight: '100vh'}}>
                    <Layout.Header>
                        <Flex>
                            <Flex flex={1}>
                                <Flex>
                                    <img id="logo-icon" src="nzinclopedia.png" alt="n-zinclopedia logo"/>
                                    <div>
                                        <div id="logo-title"><span style={{color: green[6]}}>N-</span><span style={{color: blue[4]}}>Zinc</span><span style={{color: orange[5]}}>lopedia</span></div>
                                        <div id="logo-subtitle">a database of predicted transition metal binding sites</div>
                                    </div>
                                </Flex>
                            </Flex>
                            <Flex align="center" gap="small">
                                <Tooltip title="Download the entire N-Zinclopedia database as a CSV file">
                                    <Button
                                        type="primary"
                                        variant="filled"
                                        icon={<DownloadOutlined/>}
                                        size="large"
                                        href='nzinclopedia.csv'
                                        target="_blank">
                                        Download the database
                                    </Button>
                                </Tooltip>
                                <Tooltip title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}>
                                    <Button
                                        variant="filled"
                                        icon={darkMode ? <SunOutlined/> : <MoonOutlined/>}
                                        size="large"
                                        onClick={() => {setDarkMode(!darkMode)}}
                                    />
                                </Tooltip>
                            </Flex>
                        </Flex>
                    </Layout.Header>
                    <Layout.Content>
                        <div id="info-top">
                            <p>Use the icons in the column headers to sort, filter and search through the data.</p>
                        </div>
                        <DataTable darkMode={darkMode}/>
                        <div id="info-bottom">
                            <p>
                                Data aggregation procedure: Mechtinger, G., Axel, G., Marcellino, L., M. Bowman, A., Slusky, J., & Ben-Tal, N. (2026). N-Zinclopedia: A database of predicted transition metal-binding sites and metalloenzymes. <i>bioRxiv</i>, 2026-10.
                                <a href="https://doi.org/10.64898/2026.10.18.759936" target="_blank">https://doi.org/10.64898/2026.10.18.759936</a>
                            </p>
                            <p>
                                <strong>ZingSight %</strong> is the predicted probability of metal binding at this site - Mechtinger, G., Axel, G., Kolodny, R., & Ben‐Tal, N. (2025). Interpretable prediction of zinc ion location in proteins with ZincSight. <i>Protein Science</i>, 34(11), e70350.&nbsp;
                                <a href="https://doi.org/10.1002/pro.70350" target="_blank">https://doi.org/10.1002/pro.70350</a>
                            </p>
                            <p>
                                <strong>MAHOMES II</strong> is used to predict whether the site is catalytic - Feehan, R., Copeland, M., Franklin, M. W., & Slusky, J. S. (2023). MAHOMES II: A webserver for predicting if a metal binding site is enzymatic. <i>Protein Science</i>, 32(4), e4626.
                                <a href="https://doi.org/10.1002/pro.4626" target="_blank">https://doi.org/10.1002/pro.4626</a>
                            </p>
                        </div>
                    </Layout.Content>
                </Layout>
            </App>
        </ConfigProvider>
    )
}

export default Main