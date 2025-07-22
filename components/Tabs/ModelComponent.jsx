import React from 'react';
import { Tabs } from 'antd';
const { TabPane } = Tabs;

const ModelComponent = ({ ambientPlant, productFeatures, productGallery }) => {
    return (
        <div className='flex space-x-6 items-center'>
            <img src='' alt="" className=''/>
            <div className="flex flex-col justify-center">
                <Tabs
                    defaultActiveKey='1'
                >
                    <TabPane
                        tab='Caracteristicas'
                    >
                        <div className='flex'>
                            {ambientPlant && (
                                <img src={ambientPlant}/>
                            )}
                            <div className='flex flex-col space-y-3'>
                                
                            </div>
                        </div>
                    </TabPane>
                    <TabPane
                        tab='Galería'
                    >
                        <div className='flex'>
                            {ambientPlant && (
                                <img src={ambientPlant}/>
                            )}
                        </div>
                    </TabPane>
                </Tabs>
            </div>
        </div>
    );
}

export default ModelComponent;
